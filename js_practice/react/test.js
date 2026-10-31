// const userSearch = "employee.json";
// const safeSearch = RegExp.escape(userSearch);
// console.log(safeSearch);
// const safePattern = new RegExp(safeSearch);
// console.log(safePattern.test("Open employee.json")); // True

console.log("test");

export async function litConvert(ns, target) {

  // Accepts the target server and list of lit files on that server
  // Reads the lit files and saves a txt version in /lore/ on home

  ns.tprint(`Function Call | litConvert | target: ${target} | ${litFiles}`);
  const litFiles = (ns.ls(target)).filter(file => file.endsWith('.lit'))

  // if target is remote, copy lit files to home to process
  if (target !== "home") {
    ns.scp(litFiles, "home", target);
  }

  for (const file of litFiles) {

    // Read file contents and convert HTML to formatted text
    let rawHTML = ns.read(`/${file}`);
    if (rawHTML !== "") {
      let parser = new DOMParser();
      let doc = parser.parseFromString(rawHTML, 'text/html');
      let formattedText = doc.body.textContent || doc.body.innerText || "";

      // Save formatted text to txt file with server tag
      let newFileExt = file.replace(".lit", ".txt");
      let newFileName = `/lore/${target}_${newFileExt}`
      ns.tprint(newFileName)
      ns.write(newFileName, formattedText, "w");
    } else {
      ns.tprint(`litConvert | WARNING | HTML Blank, skipped: ${file}`);
    };
  };
};


/** @param {NS} ns */
export async function organizeFiles(ns, target, litFiles) {

  ns.tprint(`Function Call | litConvert | target: ${target}`);

  
};

/** @param {NS} ns */
export async function loreSave(ns, target) {

  ns.tprint(`Function Call | loreSave | target: ${target}`);

  try {

    const litFiles = await createLitList(ns, target)

    if (litFiles.length === 0) {
      ns.tprint(`loreSave | INFO | No lore files found on ${target}`)

    } else {
      await litConvert(ns, target, litFiles);
      await organizeFiles(ns, target, litFiles);
    }

    return litFiles.length

  } catch (err) {
    ns.tprint(`loreSave | ERROR | ${err}`);
  };
};

async pullLitFiles() {

    this.log.debug("Function call | pullLitFiles()")
    let litCount = 0

    // DO NOT RUN ON n00dles
    if (this.hostname === "n00dles") {
      return litCount   // returns 0
    }

    // Create array of lit files, scp to home if on remote 
    const litFiles = this.ls.filter(file => file.endsWith('.lit'));
    if (this.hostname !== "home") {
      this.ns.scp(litFiles, "home", this.hostname);
    }
  
    // Iterate over files - read .lit as .html, then write into lore directory as .txt
    for (const file of litFiles) {

      let rawHTML = this.ns.read(`/${file}`);
      
      if (rawHTML !== "") {

        let parser = new DOMParser();
        let content = parser.parseFromString(rawHTML, 'text/html');
        let formattedContent = content.body.textContent || content.body.innerText || "";

        let newFileName = `/lore/${file.replace(".lit", ".txt")}`;
        this.ns.write(newFileName, formattedContent, "w");

      } else {
        this.log.warn(`Skipped blank HTML for ${file}`);
      };
    };