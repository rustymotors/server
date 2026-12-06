import { type ServerLogger } from "@rustymotors/logging";
/**
 * @module shared/Configuration
 * @exports Configuration
 */
export declare class Configuration {
    certificateFile: string;
    privateKeyFile: string;
    publicKeyFile: string;
    host: string;
    logLevel: string;
    static instance: Configuration | undefined;
    /**
     * Constructs a new Configuration instance.
     *
     * @param {Object} params - The configuration parameters.
     * @param {string} params.host - The host address.
     * @param {string} params.certificateFile - The path to the certificate file.
     * @param {string} params.privateKeyFile - The path to the private key file.
     * @param {string} params.publicKeyFile - The path to the public key file.
     * @param {string} params.logLevel - The logging level.
     * @param {Logger} params.logger - The logger instance.
     */
    constructor({ host, certificateFile, privateKeyFile, publicKeyFile, logLevel, logger, }: {
        host: string;
        certificateFile: string;
        privateKeyFile: string;
        publicKeyFile: string;
        logLevel: string;
        logger: ServerLogger;
    });
    /**
     * Creates a new instance of the Configuration class.
     *
     * @param host - The host address.
     * @param certificateFile - The path to the certificate file.
     * @param privateKeyFile - The path to the private key file.
     * @param publicKeyFile - The path to the public key file.
     * @param logLevel - The logging level.
     * @param logger - The logger instance.
     * @returns A new Configuration instance.
     */
    static newInstance({ host, certificateFile, privateKeyFile, publicKeyFile, logLevel, logger, }: {
        host: string;
        certificateFile: string;
        privateKeyFile: string;
        publicKeyFile: string;
        logLevel: string;
        logger: ServerLogger;
    }): Configuration;
    /**
     * Returns the singleton instance of the Configuration class.
     *
     * @throws {Error} If the Configuration instance has not been initialized using newInstance.
     * @returns {Configuration} The singleton instance of the Configuration class.
     */
    static getInstance(): Configuration;
}
export declare function getServerConfiguration(): Configuration;
