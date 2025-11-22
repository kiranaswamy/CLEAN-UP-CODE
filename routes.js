let fs = require('fs')

const requestHandler = (req,res)=>{
 // console.log('server is started')

    if(req.url === '/'){

    res.setHeader('content-type','text/html');
    res.end(`
        <form action ='/message' method='POST'>
            <label>Name:</label>
            <input type='text' name='username'></input>
            <button>Add</button>
        </form>
    `)
    }else{
        if(req.url ==='/message'){
        res.setHeader('content-type','text/html');
        let dataChunks = [];
        req.on('data',(chunks)=>{
            dataChunks.push(chunks);
        })
        req.on('end',()=>{
            let combineBuffer = Buffer.concat(dataChunks);
            let value = combineBuffer.toString().split('=');
            console.log(value)

            const formValue  = value[1];

            fs.writeFile('formValue.txt',formValue,(err)=>{
                res.statusCode = 302;
                res.setHeader('Location','/');
                res.end();
            })
        })
        }
       else{
        if(req.url === '/read'){
            fs.readFile('formValue.txt',(err,data)=>{
                console.log(data.toString())
                res.end(`
                    <h1>${data.toString()}</h1>`)
            })
        }
       }
    }
}
 const anotherFunction =()=>{
        console.log('This is another function')
    }
module.exports.handler = requestHandler;
module.exports.testFunction = anotherFunction;