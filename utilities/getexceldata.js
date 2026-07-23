import xlsx from 'xlsx';

export function getData(path,sheetname){

    const workbook = xlsx.readFile(path);
    const sheet = workbook.Sheets[sheetname];
    const data = xlsx.utils.sheet_to_json(sheet);
    return data;
}
