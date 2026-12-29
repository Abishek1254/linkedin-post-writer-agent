import { graph} from "./src/graph";
import readline from "node:readline/promises" ;

async function main() {
    const rl= readline.createInterface({
        input:process.stdin,
        output:process.stdout
       });
    const app= graph.compile();
    
    while(true) {
        const input= await rl.question("YOU : ");
        if(input==='bye')
        break;

     const result= await app.invoke({
        messages:[
            {
            role:'user',
            content:input
            }
        ]
    });
    console.log("GENERATED POST : ", result.messages.at(-1)?.content);
    }
    
    rl.close();
}

main();