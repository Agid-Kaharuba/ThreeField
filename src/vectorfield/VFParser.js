import struct from "python-struct";
import toBuffer from "blob-to-buffer";
import { Vector3 } from "three";
import Vectorfield from "./vectorfield";

const VFParser = {

    /**
     * @param {Blob} blob
     * @return {Promise<Vectorfield>}
     */
    async readBlob(blob) {
        return new Promise((resolve, reject) => {
            toBuffer(blob, (err, buffer) => {
                if (err) throw err;

                let firstData = struct.unpack("<4c3H", buffer);
                let dataTypeArray = firstData.slice(0, 4);
                let dataType = dataTypeArray.join("");

                if (dataType === "VF_V") {
                    let size = new Vector3();
                    size.x = firstData[4];
                    size.y = firstData[5];
                    size.z = firstData[6];
                    let arraySize = size.x * size.y * size.z * 3;

                    let completeData = struct.unpack(`<4c3H${arraySize}f`, buffer);
                    let vectors = completeData.slice(7);

                    let vectorfield = new Vectorfield(size);
                    vectorfield.fillFrom1DArray(vectors);
                    resolve(vectorfield);
                }
                reject(`Unsupported data type ${dataType}`)
            });
        });
    },

    /**
     * @param {Vectorfield} vectorfield
     * @return {Blob}
     */
    writeBlob(vectorfield)
    {
        return new Blob([this.writeBuffer(vectorfield)]);
    },

    /**
     * @param {Vectorfield} vectorfield
     * @return {Buffer}
     */
    writeBuffer(vectorfield) {
        let vectors = vectorfield.getFloatArray();

        let data = ["V", "F", "_", "V",
            vectorfield.resolution.x, vectorfield.resolution.y, vectorfield.resolution.z,
            ...vectors];

        return struct.pack(`<4c3H${vectors.length}f`, data);
    },
};

export default VFParser;