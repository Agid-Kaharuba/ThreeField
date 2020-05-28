import Rete from "rete";

export default class CustomOutput extends Rete.Output {
    constructor(key, socket, { multiConns, title, extra } = {}) {
        super(key, title || `${extra || ""} ${socket.name} Out`, socket, multiConns || true);
    }
}