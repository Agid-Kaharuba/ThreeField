/**
 * @return {Promise<string>}
 */
async function runTextFileUpload() {
    let file = await runFileUpload();

    return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onloadend = (evt) => {
            resolve(evt.target.result);
        };
        reader.readAsText(file);
    });
}

/**
 * @return {Promise<Blob>}
 */
async function runFileUpload() {
    return new Promise(resolve => {
        const input = document.createElement("input");
        input.type = "file";
        input.onchange = (evt) => {
            resolve(evt.target.files[0]);
        };
        input.click();
    });
}

/**
 * @param {Blob} blob
 * @param {string} filename
 */
function runFileDownload(blob, filename = "untitled") {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
}

export default {runFileUpload, runTextFileUpload, runFileDownload}