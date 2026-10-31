// dashFunctions


// ####################################################
//                   litSave
// ####################################################
/** @param {NS} ns */
export async function litSave(ns, target) {
  // Allow it to dynamically switch between msg and txt? 


  // Use regex to find lit files, then save them to host
  // Because its hard coded, probably don't need to do the safe option
  const fileList = ns.ls(target)
  const search = ".lit";
  const safeSearch = RegExp.escape(search)
  const safePattern = new RegExp(safeSearch)

  // add lit file names to a set
  const litFiles = new Set();
  for (const file of fileList) {
    if (safePattern.test(file)) {
      litFiles.add(file)
    };
  };
  ns.tprint(litFiles);

  // convert lit files to .txt files
  // I think this will only work locally 
  const revisedNames = new Set()

  for (const file of litFiles) {

    // Read file contents and convert HTML to formatted text
    let rawHTML = ns.read(file);
    if (litText !== "") {
      let parser = new DOMParser();
      let doc = parser.parseFromString(rawHTML, 'text/html');
      let formattedText = doc.body.textContent || doc.body.innerText || "";

      // Save formatted text to txt file with server tag
      let newFileExt = file.replace(".lit", ".txt");
      let newFileName = `${target}_${newFileExt}`
      ns.write(newFileName, formattedText, "w");
      revisedNames.add(newFileName)
    };
  };

  ns.tprint(`Converted ${revisedNames.size} files: ${revisedNames}`)

};

  // const targetFP = `n00dles/
  // send lit files to n00dles for storage
//   for (const file of litFiles) {
//     ns.scp(file)


//   }
// };

// ####################################################
//                   litSave
// ####################################################







/** @param {NS} ns */
export async function main(ns) {
  const target = ns.args[0] ?? ns.getHostname();
  await litSave(ns, target)
};
