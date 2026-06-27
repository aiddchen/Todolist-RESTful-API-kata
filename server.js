const http = require('http');
const {
    res_util,
    res_200,
    res_400,
    res_404
} = require('./res_hepler');
const { add_todo } = require('./utils');


// variables -------------------------------------------------------------------------------
const headers = {
    'Access-Control-Allow-Headers': 'Content-Type, Authorization, Content-Length, X-Requested-With',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'PATCH, POST, GET,OPTIONS,DELETE',
    'Content-Type': 'application/json'
};

const todos = [
    add_todo('test')
]


// -------------------------------------------------------------------------------
const getReqListener = (req, res) => {
    // 接收資料
    let body = '';
    req.on('data', chunk => { body += chunk })
    // req.on('end', ()=>{ console.log(JSON.parse(body)) })

    if (req.url==='/todos') {
        if (req.method==="GET"){
            res_200(res, {'todos': todos});
        } else if (req.method==="POST") {
            req.on('end', ()=>{
                try {
                    const title = JSON.parse(body).title;

                    if (title === undefined) {
                        res_200(res, {
                            'status': '新增失敗',
                            'error': "資料缺少 'title' 屬性",
                        })
                        return
                    }

                    todos.push(add_todo(title));
                    res_200(res, {
                        'status': '新增成功',
                        'todos': todos,
                    })
                } catch (err) {
                    console.log(`Error: ${err}`)
                    res_200(res, {
                        'status': '新增失敗',
                        'error': 'Only support JSON',
                    })
                }
                
            })
        } else if (req.method==="DELETE") {
            todos.length = 0;
            res_200(res, {'todos': todos});
        } else {
            res_400(res);
        }
    } else if (req.url.startsWith("/todos/")) {
        if (req.method==='DELETE') {
            const id = req.url.split('/').pop();
            const idIndex = todos.findIndex(obj => obj.id === id);
            if (idIndex !== -1) {
                const deleted_obj = todos.splice(idIndex, 1);
                res_200(res, {'status': '成功刪除單筆資料', 'data': deleted_obj})
            } else {
                res_200(res, {'status': "刪除單筆資料失敗", 'error': '查無資料'});
            }
        } else if (req.method === "PATCH") {
            req.on('end', ()=>{
                const title = JSON.parse(body).title;
                const id = req.url.split('/').pop();
                const idIndex = todos.findIndex(obj => obj.id === id);
                if (title !== undefined && idIndex !== -1) {
                    todos[idIndex].title = title;
                    res_200(res, {'status': '成功修改單筆資料', 'todos': todos})
                } else {
                    res_200(res, {'status': "修改單筆資料失敗"});
                }
            })
        } else {
            res_400(res);
        }
    } else if (req.method==='OPTIONS') {
        res_200(res, 'options');
    } else {
        res_400(res);
    }
}


// main -------------------------------------------------------------------------------
const server = http.createServer(getReqListener);
server.listen(process.env.PORT || 8000);