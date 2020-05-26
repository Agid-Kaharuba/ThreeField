async function runFileUpload() {
    return new Promise(resolve => {
        const input = document.createElement("input");
        input.type = "file";
        input.onchange = (evt) => {
            const reader = new FileReader();
            reader.onloadend = (evt) => {
                resolve(evt.target.result);
            };
            reader.readAsText(evt.target.files[0]);
        };
        input.click();
    });
}

function runFileDownload(blob, filename = "untitled") {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
}

export default {runFileUpload, runFileDownload}