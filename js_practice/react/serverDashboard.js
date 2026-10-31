import { litSave } from "./scripts/serverFunctions.js";

/** @param {NS} ns */
export async function main(ns) {

  // ##############################################
  //Prompt for host selection. if invalid, error
  const host = await ns.prompt("Host: ", { type: "text" });

  if (!host || !ns.serverExists(host)) {
    ns.tprint(`Server '${host}' does not exist`)
    return
  }


  // ##############################################
  // prompt for action 
  
  
  while (true) {
    let promptHeader = `Server: ${host}\nFiles:\n${ns.ls(host)}\n\n`
    
    /// Main Window - Choose an Action
    let serverInfoPrompt = promptHeader + `Choose action: `
    let action = await ns.prompt(serverInfoPrompt, 
                                  {type: "select",
                                  choices: ["ls", 
                                            "delete contracts",
                                            "delete file",
                                            "deploy file",
                                            "run file",
                                            "pull lit files",
                                            "exit"]});
    
    
    switch (action) {

      case "ls":
        ns.tprint(ns.ls(host));
        break;

      case "delete contracts":

        let delete_count = 0;

        for (const file of ns.ls(host)) { 
          if (/\.cct/.test(file)) {
            ns.rm(file, host)
            delete_count++;
          }
        }
      
        ns.tprint(`Deleted ${delete_count} contract files`);
        break;

      case "delete file":
        let delPrompt = promptHeader + `Select file to delete from ${host}: `;
        let delFile = await ns.prompt(delPrompt, 
                                      {type: "select",
                                      choices: ns.ls(host)});
        
        ns.rm(delFile, host);
        ns.tprint(`Deleted: ${delFile}`);
        break;

      case "deploy file":

        let fileOptions = ns.ls("home", "scripts/");
        let deployPrompt = promptHeader + `Select file to deploy to ${host}:`
        let deployFile = await ns.prompt(deployPrompt, 
                                  {type: "select",
                                  choices: fileOptions});
        ns.scp(deployFile, host, "home");

        // could add actual validation here eventually to see if file did go 
        ns.tprint(`Deployed ${deployFile} to ${host}`);
        break;

      case "run file":
        let runPrompt = promptHeader + "Select file to run: ";
        let runFile = await ns.prompt(runPrompt,
                                      {type: "select",
                                      choices: ns.ls(host)});
        
        let paramPrompt = promptHeader + "Add parameter"
        let runParam = await ns.prompt(paramPrompt,
                                        {type: "text"})
        
        if (runParam !== "") {
          let paramText = runParam
        }
         
        // could add threads, dynamically calc threads 
        let execSuccess = ns.exec(runFile, host, 1, paramText);
        ns.tprint(`If succesful, not 0: ${execSuccess}`);
        break;

      case "pull lit files":
    

        break;

      case "exit":
        return;
    }
  }
}