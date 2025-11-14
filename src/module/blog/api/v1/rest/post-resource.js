const data = req.body;
try {
    console.log(data.post);
    result = await Post.create(data);
    return resp.status(20).send({sucess: true, msg: 'Post criado com sucesso'});
    } catch (err) {
        return resp.status(500).send({sucess: false, msg: 'Erro ao criar post'});
    }

router.put(
    process.env.BASE_URL + '/api/v1/rest/postt/:id',
    async (req, resp) => {
        const id = req.params.id;
const Post = await model.Post.schema('public');
const data = await Post.findByPk(id);
const antigo = {...data.dataValues};
if (!data) {
    return resp.status(500).send({sucess: false, msg: 'Post não encontrado'});
}
try {
    let novo = await data.update(req.body);
    return resp.status(200).send({sucess: true, msg: `Post ${data.title} alterado com sucesso`});
} catch (err) {
    return resp.status(500).send({sucess: false, msg: 'Erro ao alterar post'});
    }
});
module.exports = router