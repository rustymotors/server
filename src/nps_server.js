"use strict";
// mcos is a game server, written from scratch, for an old game
// Copyright (C) <2017>  <Drazi Crendraven>
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published
// by the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU Affero General Public License for more details.
//
// You should have received a copy of the GNU Affero General Public License
// along with this program.  If not, see <https://www.gnu.org/licenses/>.
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
Object.defineProperty(exports, "__esModule", { value: true });
var rusty_motors_gateway_1 = require("rusty-motors-gateway");
var rusty_motors_shared_1 = require("rusty-motors-shared");
var rusty_motors_database_1 = require("rusty-motors-database");
function main() {
    var _a;
    var coreLogger = (0, rusty_motors_shared_1.getServerLogger)('npx/core');
    try {
        (0, rusty_motors_shared_1.verifyLegacyCipherSupport)();
        // Initialize database services from environment (12-factor app pattern)
        var databaseUrl = (0, rusty_motors_shared_1.requireEnv)(['DATABASE_URL']).DATABASE_URL;
        var sqlitePath = (_a = process.env['SQLITE_PATH']) !== null && _a !== void 0 ? _a : 'data/lotus.db';
        // Create and register injectable database services
        var dbServices = (0, rusty_motors_database_1.createDatabaseServices)({
            postgresUrl: databaseUrl,
            sqlitePath: sqlitePath,
            logger: coreLogger,
        });
        rusty_motors_shared_1.databaseProvider.register(dbServices);
        // Verify connection
        if (!dbServices.auth.isDatabaseConnected) {
            coreLogger.error('Database connection failed. Exiting.');
            process.exit(1);
        }
        coreLogger.info('Database services initialized');
        // Initialize the service registry with default services
        (0, rusty_motors_gateway_1.initializeServiceRegistry)();
        coreLogger.info('Service registry initialized');
    }
    catch (err) {
        coreLogger.error("Error in core server", { err: err });
        process.exitCode = 1;
        return;
    }
    try {
        var config = (0, rusty_motors_shared_1.getServerConfiguration)();
        var sanitizedConfig = __assign(__assign({}, config), { certificateFile: '[REDACTED]', privateKeyFile: '[REDACTED]', publicKeyFile: '[REDACTED]' });
        coreLogger.debug("Pre-flight checks passed. Starting server with config: ".concat(JSON.stringify(sanitizedConfig)));
        var tcpListeningPortList = [
            6660, 7003, 8228, 8226, 8227, 9000, 9001, 9002, 9003, 9004, 9005,
            9006, 9007, 9008, 9009, 9010, 9011, 9012, 9013, 9014, 9015, 9016,
            9017, 9018, 9019, 9020, 10001, 43200, 43300, 43400, 53303,
        ];
        var udpListeningPortList = [
            6660, 7003, 8228, 8226, 8227, 9000, 9001, 9002, 9003, 9004, 9005,
            9006, 9007, 9008, 9009, 9010, 9011, 9012, 9013, 9014, 9015, 9016,
            9017, 9018, 9019, 9020, 10001, 43200, 43300, 43400, 53303,
        ];
        var gatewayServer = new rusty_motors_gateway_1.Gateway({
            config: config,
            tcpListeningPortList: tcpListeningPortList,
            udpListeningPortList: udpListeningPortList,
        });
        coreLogger.info('Starting server');
        gatewayServer.start();
    }
    catch (err) {
        return captureAndLogErrorAndSetNotZeroExitCode(err, coreLogger);
    }
}
main();
function captureAndLogErrorAndSetNotZeroExitCode(err, coreLogger) {
    coreLogger.error("Error in core server", { err: err });
    process.exitCode = 1;
    return;
}
