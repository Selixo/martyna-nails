# Database backups

The Supabase Free plan has no backups, so the `backup` GitHub Actions workflow takes one every night: roles, schema and data, archived and encrypted with an [age](https://github.com/FiloSottile/age) key. Artifacts are kept for 30 days. The nightly connection also keeps Supabase from pausing the project.

The repository is public, so an unencrypted artifact could be downloaded by anyone.

## One-time setup

1. Install age (`winget install FiloSottile.age`) and create a key: `age-keygen -o martyna-nails-backup.key`.
2. Store the `.key` file in a password manager and offline. **Never in the repository.** Without it the backups cannot be read.
3. Put the `Public key: age1…` line in GitHub: Settings → Environments → `production` → Environment variables → `BACKUP_AGE_RECIPIENT`.
4. In the same environment add the secret `SUPABASE_DB_URL`: Supabase → Project Settings → Database → Connection string (Session pooler, with password).
5. Run it once by hand: Actions → backup → Run workflow, and check that an artifact appears.

## Restore (rehearse once a quarter)

```bash
age -d -i martyna-nails-backup.key martyna-nails-YYYY-MM-DD.tar.gz.age | tar -xz
psql "$TARGET_DB" -f backup/roles.sql
psql "$TARGET_DB" -f backup/schema.sql
psql "$TARGET_DB" -c "SET session_replication_role = replica" -f backup/data.sql
```

Rehearse on the local database (`pnpm db:start`) or on staging, never on production.
