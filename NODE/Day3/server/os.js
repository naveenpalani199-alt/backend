import os from "os";

export const getOsDetails = () => {
    return {
        platform: os.platform(),
        machineName: os.hostname(),
        homeDirectory: os.homedir(),
        totalRAM: (os.totalmem() / 1024 ** 3).toFixed(2) + " GiB",
        freeRAM: (os.freemem() / 1024 ** 3).toFixed(2) + " GiB"
    };
};