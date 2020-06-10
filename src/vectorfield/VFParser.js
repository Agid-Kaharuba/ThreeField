import struct from "python-struct";
import toBuffer from "blob-to-buffer";
import { Vector3 } from "three";
import Vectorfield from "./vectorfield";

const VFParser = {readBlob, writeBlob};

/**
 * @param {Blob} blob
 * @return {Promise<Vectorfield>}
 */
async function readBlob(blob) {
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
                vectorfield.fillFromFloatArray(vectors);
                resolve(vectorfield);
            }
            reject(`Unsupported data type ${dataType}`)
        });
    });
}

/**
 * @param {Vectorfield} vectorfield
 * @return {Blob}
 */
function writeBlob(vectorfield) {
    return new Blob([writeBuffer(vectorfield)]);
}

/**
 * @param {Vectorfield} vectorfield
 * @return {Buffer}
 */
function writeBuffer(vectorfield) {
    let vectors = vectorfield.getFloatArray();

    console.log(vectors);

    let data = ["V", "F", "_", "V",
        vectorfield.size.x, vectorfield.size.y, vectorfield.size.z,
        ...vectors];

    return struct.pack(`<4c3H${vectors.length}f`, data);
}

export default VFParser;