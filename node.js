module.exports = function(RED) {
    function PlaygroundNode(config) {
        RED.nodes.createNode(this, config);
        var node = this;
        node.on('input', function(msg) {
            msg.payload = "hamdan504 - playground function";
            node.send(msg);
        });
    }
    RED.nodes.registerType("playground", PlaygroundNode);
}
