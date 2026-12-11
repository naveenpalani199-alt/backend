import path from "path";

export const getPathDetails = () => {
    const filePath = path.join("documents", "reports", "students.csv");

    return {
        fullPath: filePath,
        parentFolder: path.dirname(filePath),
        fileName: path.basename(filePath),
        extension: path.extname(filePath)
    };
};