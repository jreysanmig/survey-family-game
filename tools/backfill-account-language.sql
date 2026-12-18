-- One-time: give every account that has no language yet the one its games
-- were hosted in, so a host signing in after the language picker ships opens
-- where they left off instead of on a region guess.
--
-- The language picked last is stored on the account's profile as sfg_lang,
-- with sfg_lang_at, the time it was picked in milliseconds. This sets both.
--
-- Which language an account gets:
--   the game played most recently (a game still in progress keeps the time
--   of its last move; nothing else records play), else the game made most
--   recently, else English for an account with no games.
-- A game saved before languages existed has no pack on it and is Filipino.
--
-- Only accounts with no sfg_lang are touched, so it is safe to run again,
-- for example once more straight after the deploy.
--
-- Run the first statement to see what would change, then the second to
-- change it. Paste into the Supabase SQL editor for this project.


-- 1. Preview: one row per account that would be given a language.
with g as (
  select owner,
         case when rounds->0->'_game'->>'pack' in ('fil', 'en')
              then rounds->0->'_game'->>'pack' else 'fil' end           as pack,
         nullif(rounds->0->'_game'->'live'->>'at', '')::bigint          as played_ms,
         created_at
  from public.games
),
pick as (
  select distinct on (owner) owner, pack
  from g
  order by owner, (played_ms is null), played_ms desc, created_at desc
)
select u.id, u.email,
       coalesce(p.pack, 'en')                                           as language,
       case when p.pack is null then 'no games' else 'from games' end  as why
from auth.users u
left join pick p on p.owner = u.id
where not coalesce(u.raw_user_meta_data, '{}'::jsonb) ? 'sfg_lang'
order by u.created_at;


-- 2. Apply.
with g as (
  select owner,
         case when rounds->0->'_game'->>'pack' in ('fil', 'en')
              then rounds->0->'_game'->>'pack' else 'fil' end           as pack,
         nullif(rounds->0->'_game'->'live'->>'at', '')::bigint          as played_ms,
         created_at
  from public.games
),
pick as (
  select distinct on (owner) owner, pack
  from g
  order by owner, (played_ms is null), played_ms desc, created_at desc
)
update auth.users u
set raw_user_meta_data = coalesce(u.raw_user_meta_data, '{}'::jsonb) ||
      jsonb_build_object('sfg_lang', coalesce(p.pack, 'en'),
                         'sfg_lang_at', (extract(epoch from now()) * 1000)::bigint)
from auth.users u2
left join pick p on p.owner = u2.id
where u.id = u2.id
  and not coalesce(u.raw_user_meta_data, '{}'::jsonb) ? 'sfg_lang'
returning u.id, u.raw_user_meta_data->>'sfg_lang' as language;
