export declare const DATABASE_PATH: string;
export declare const SQL: {
    readonly CREATE_USER_TABLE: "\n        CREATE TABLE IF NOT EXISTS user(\n        username TEXT UNIQUE NOT NULL,\n        password TEXT NOT NULL,\n        customerId INTEGER PRIMARY KEY NOT NULL\n    ) STRICT";
    readonly CREATE_SESSION_TABLE: "\n        CREATE TABLE IF NOT EXISTS session(\n        id INTEGER PRIMARY KEY AUTOINCREMENT,\n        contextId TEXT UNIQUE NOT NULL,\n        customerId INTEGER NOT NULL,\n        profileId INTEGER DEFAULT 0\n\n    ) STRICT";
    readonly INSERT_USER: "insert \n\tinto login (login_name, \"password\", customer_id) \n\tvalues ($username, $password, $customer_id)\n\ton conflict (customer_id) do update set password = $password;";
    readonly FIND_USER: "SELECT * FROM user WHERE username = ? AND password = ?";
    readonly GET_ALL_USERS: "SELECT * FROM user";
    readonly UPDATE_SESSION: "INSERT OR REPLACE INTO session (contextId, customerId, profileId) VALUES (?, ?, ?)";
    readonly FIND_SESSION_BY_CONTEXT: "SELECT * FROM session WHERE contextId = ?";
};
