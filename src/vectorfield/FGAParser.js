import Vectorfield from "./vectorfield";
import { Vector3 } from "three";

const FGAParser = {

    /**
     * @param {String} data
     * @return {Vectorfield}
     */
    readString(data) {
        let dataset = data
            .replace(" ", "")
            .trim()
            .slice(0, -1) // Remember to remove the last comma
            .split(",");

        let resolutionX = parseInt(dataset[0]);
        let resolutionY = parseInt(dataset[1]);
        let resolutionZ = parseInt(dataset[2]);

        let size = new Vector3(resolutionX, resolutionY, resolutionZ);
        let vectorfield = new Vectorfield(size);

        let minX = parseFloat(dataset[3]);
        let maxX = parseFloat(dataset[6]);
        let xRangeScale = 2 / (maxX - minX);

        let minY = parseFloat(dataset[4]);
        let maxY = parseFloat(dataset[7]);
        let yRangeScale = 2 / (maxY - minY);

        let minZ = parseFloat(dataset[5]);
        let maxZ = parseFloat(dataset[8]);
        let zRangeScale = 2 / (maxZ - minZ);

        let vectors = dataset.slice(9)
            .map(v => parseFloat(v))
            .map((v, i) => {
                //Convert ranges using the formula (value - oldMin) * (newRange / oldRange) + newMin
                if (i % 3 === 0) {
                    // Currently at x
                    return (v - minX) * xRangeScale - 1;
                } else if (i % 3 === 1) {
                    // Currently at y
                    return (v - minY) * yRangeScale - 1;
                } else {
                    // Currently at z
                    return (v - minX) * zRangeScale - 1;
                }
            });

        vectorfield.fillFrom1DArray(vectors);
        return vectorfield;
    },

    /**
     * @param {Vectorfield} vectorfield
     */
    writeBlob(vectorfield) {
        return new Blob([this.writeBuffer(vectorfield)]);
    },

    /**
     * @param {Vectorfield} vectorfield
     */
    writeBuffer(vectorfield) {
        let vectors = vectorfield.getFloatArray();
        let data = [
            vectorfield.resolution.x, vectorfield.resolution.y, vectorfield.resolution.z,
            -1, -1, -1,
            1, 1, 1,
            ...vectors
        ];
        return Buffer.from(data.join(","));
    },
};

export default FGAParser;