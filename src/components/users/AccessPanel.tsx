import SettingsSection from '@/components/admin/settings/SettingsSection'
import List from '@/components/admin/ui/list/List'
import ListSkeleton from '@/components/admin/ui/ListSkeleton'
import Switch from '@/components/admin/ui/Switch'
import InfoTip from '@/components/admin/ui/tooltip/InfoTip'
import APPS from '@/constants/APPS'
import useAccessMutation from '@/hooks/users/useAccessMutation'
import type UserItem from '@/types/users/UserItem'

interface Props {
  users?: UserItem[]
}

export default function AccessPanel({ users }: Props) {
  const access = useAccessMutation()

  return (
    <SettingsSection
      title="Access"
      info={
        <InfoTip label="App access">
          Changes are saved immediately. Admins always have access to every app.
          Only admins can open Users.
        </InfoTip>
      }
    >
      <div className="flex flex-col gap-6">
        {APPS.items.map((app) => (
          <div key={app.id} className="flex flex-col gap-3">
            <h3 className="text-sm font-medium">{app.name}</h3>
            {!users ? (
              <ListSkeleton rows={2} />
            ) : (
              <List>
                {users.map((user) => {
                  const admin = user.role === 'admin'
                  const changing =
                    access.isPending &&
                    access.variables.userId === user.id &&
                    access.variables.appId === app.id
                  const checked =
                    admin ||
                    (changing
                      ? access.variables.allowed
                      : (user.apps?.includes(app.id) ?? false))

                  return (
                    <li
                      key={user.id}
                      className="flex items-center justify-between gap-4 px-4 py-1.5"
                    >
                      {admin ? (
                        <span className="flex min-h-11 items-center text-sm md:min-h-10">
                          {user.name}
                        </span>
                      ) : (
                        <Switch
                          label={user.name}
                          ariaLabel={`${user.name}: ${app.name} access`}
                          checked={checked}
                          disabled={app.id === 'users' || access.isPending}
                          className="min-w-0 flex-1"
                          onChange={(allowed) =>
                            access.mutate({
                              userId: user.id,
                              appId: app.id,
                              allowed
                            })
                          }
                        />
                      )}
                      {admin && (
                        <span className="text-sm text-muted">Admin</span>
                      )}
                    </li>
                  )
                })}
              </List>
            )}
          </div>
        ))}
      </div>
    </SettingsSection>
  )
}
