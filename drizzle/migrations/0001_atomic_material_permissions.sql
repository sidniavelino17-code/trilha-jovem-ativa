create function public.replace_material_access(target_user uuid, activity_ids text[]) returns void language plpgsql security invoker set search_path=public as $$ begin
if not public.has_role((select auth.uid()),'admin') then raise exception 'Acesso negado'; end if;
if cardinality(activity_ids)>600 then raise exception 'Seleção inválida'; end if;
if not exists(select 1 from public.profiles where id=target_user) then raise exception 'Membro não encontrado'; end if;
delete from public.material_access where user_id=target_user;
insert into public.material_access(user_id,scope,material_id) select target_user,'activity',id from (select distinct unnest(activity_ids) as id) s;
end $$;
revoke all on function public.replace_material_access(uuid,text[]) from public,anon;
grant execute on function public.replace_material_access(uuid,text[]) to authenticated, service_role;