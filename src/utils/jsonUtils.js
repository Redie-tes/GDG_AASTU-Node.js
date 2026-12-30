import fs from 'node:fs/promises';
export async function readJson(filepath, fallback){
    try {
        const data = await fs.readFile(filepath, 'utf8');
        return JSON.parse(data);
    }catch (error)
    {
    if (error.code === 'ENOENT'){
        return fallback;
    }
    if (error instanceof SyntaxError){
        throw new Error(`Invalid JSON in ${filepath}. check the file contents.`);
    }
    throw new Error('Unable to read ${filepath}: ${error.message}');
}}
export async function writeJson(filepath, data){
    try {
        const jsonData = JSON.stringify(data, null, 2);
        const tempPath =`${filepath}.tmp`;
        await fs.writeFile(tempPath, jsonData, 'utf8');
        await fs.rename(tempPath, filepath);
    }catch (error){
        throw new Error(`Unable to write ${filepath}: ${error.message}`);
    }
}