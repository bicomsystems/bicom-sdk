import { TabPanel, TabView } from "primereact/tabview";
import { User, UserWithPresence } from "@bicomsystems/bicom-sdk";
import { Divider } from "primereact/divider";
import { Dropdown } from "primereact/dropdown";
import { useState } from "react";
import UserComponent from "./User";
import ArchivedUserComponent from "./ArchivedUser";

interface UsersProps {
  usersWithPresence: UserWithPresence[];
  archivedUsers: User[];
  departments: string[];
  callMonitorEnabled: boolean;
  downloadAvatar: (avatar: string) => Promise<string>;
  onCallMonitor: (user: User) => void;
}

function UsersComponent(props: UsersProps) {
  const [selectedDepartment, setSelectedDepartment] = useState<string>();
  return (
    <div>
      <TabView>
        <TabPanel header="Users">
          <div>
            <Dropdown
              value={selectedDepartment}
              onChange={(e) => setSelectedDepartment(e.value)}
              options={props.departments}
              placeholder="Select department"
              showClear
            />
            <Divider />
            <div>
              {props.usersWithPresence
                .filter((userWithPresence) => {
                  if (selectedDepartment) {
                    if (
                      userWithPresence.user.departments.find((department) => {
                        return department === selectedDepartment;
                      })
                    ) {
                      return userWithPresence;
                    }
                  } else {
                    return userWithPresence;
                  }
                })
                .map((userWithPresence) => (
                  <div key={userWithPresence.user.extension}>
                    <UserComponent
                      userWithPresence={userWithPresence}
                      callMonitorEnabled={props.callMonitorEnabled}
                      downloadAvatar={props.downloadAvatar}
                      onCallMonitor={props.onCallMonitor}
                    />
                    <Divider />
                  </div>
                ))}
            </div>
          </div>
        </TabPanel>
        <TabPanel header="Archived users">
          <div>
            {props.archivedUsers.map((archivedUser) => (
              <div key={archivedUser.userId}>
                <ArchivedUserComponent archivedUser={archivedUser} />
                <Divider />
              </div>
            ))}
          </div>
        </TabPanel>
      </TabView>
    </div>
  );
}

export default UsersComponent;
