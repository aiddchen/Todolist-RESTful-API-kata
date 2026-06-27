const headers = {
    'Access-Control-Allow-Headers': 'Content-Type, Authorization, Content-Length, X-Requested-With',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'PATCH, POST, GET,OPTIONS,DELETE',
    'Content-Type': 'application/json'
};

function res_util(res, status_code, headers, data='') {
    res.writeHead(status_code, headers)
    res.write(JSON.stringify({
        "status": status_code,
        "data": data,
    }))
    res.end()
}

function res_200(res, data) {
    return res_util(res, 200, headers, data)
}

function res_400(res, data='Do not support this req method.') {
    return res_util(res, 400, headers, data)
}

function res_404(res, data) {
    return res_util(res, 404, headers, data)
}

module.exports = {
    res_util,
    res_200,
    res_400,
    res_404
}