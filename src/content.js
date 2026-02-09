const url = new URL(window.location.href);
const filename = url.pathname.split("/").pop();

const installDownloadButton = () => {
    // add progress bar
    const progressBar = document.createElement("progress");
    progressBar.style.position = "fixed";
    progressBar.style.margin = "0 auto";
    progressBar.style.width = "100vw";
    progressBar.style.bottom = "0";
    progressBar.style.zIndex = "9999";
    progressBar.style.display = "none";
    // add float download button
    const downloadButton = document.createElement("button");
    downloadButton.textContent = "Download";
    downloadButton.style.position = "fixed";
    downloadButton.style.bottom = "20px";
    downloadButton.style.right = "20px";
    downloadButton.style.zIndex = "9999";
    downloadButton.addEventListener("click", () => {
        console.log("Download button clicked!");
        // fetch
        fetch(url.href)
            .then((response) => response.blob())
            .then(async (blob) => {
                // set progress bar max value
                progressBar.max = blob.size;
                progressBar.style.display = "block";
                // download and update progress bar value
                const reader = blob.stream().getReader();
                let loaded = 0;
                const data = [];
                while (true) {
                    const { done, value } = await reader.read();
                    if (done) break;
                    data.push(value);
                    loaded += value.length;
                    progressBar.value = loaded;
                }
                return new Blob(data, { type: blob.type });
            })
            .then(async (blob) => {
                // create a download link
                const downloadLink = document.createElement("a");
                downloadLink.href = URL.createObjectURL(blob);
                downloadLink.download = filename;
                // trigger download
                downloadLink.click();
                // clean up
                URL.revokeObjectURL(downloadLink.href);
            });
    });
    // add to document body
    document.body.appendChild(progressBar);
    document.body.appendChild(downloadButton);
};

installDownloadButton();
