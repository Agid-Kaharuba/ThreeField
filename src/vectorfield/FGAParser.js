import Vectorfield from "./vectorfield";
import {Vector3} from "three";

export default class FGAParser {

    static readString(data) {
        let dataset = data.split(",");
        let resolutionX = parseInt(dataset[0]);
        let resolutionY = parseInt(dataset[1]);
        let resolutionZ = parseInt(dataset[2]);

        let volume = new Vector3(resolutionX, resolutionY, resolutionZ);
        console.log("Got volume", volume);

        // Assume x, y, z resolution is all the same for now.
        let vectorfield = new Vectorfield(volume);

        let minX = dataset[3];
        let maxX = dataset[6];

        let minY = dataset[4];
        let maxY = dataset[7];

        let minZ = dataset[5];
        let maxZ = dataset[8];

        let x = 0;
        let y = 0;
        let z = 0;
        let j = 0;

        for (let i = 0; i < vectorfield.volumeSize; i++) {
            let directionX = parseFloat(dataset[i + 9]);
            let directionY = parseFloat(dataset[(i * 2) + 9]);
            let directionZ = parseFloat(dataset[(i * 3) + 9]);

            // let x = i % resolutionX;
            // let y = (i / resolutionX) % resolutionY;
            // let z = i / (resolutionX * resolutionY);
            let pos = new Vector3(x, y, z);

            let vector = new Vector3(directionX, directionY, directionZ).normalize();

            // console.log(j++, i," pos(",pos,") to vector", vector, rawvector);
            vectorfield.setAtPos(pos, vector);

            x += 1;

            if (x >= resolutionX) {
                x = 0;
                y += 1;
            }

            if (y >= resolutionY) {
                y = 0;
                z += 1;
            }
        }

        // console.log("got vectorfield", vectorfield);
        return vectorfield;
    }

    static writeBlob(data) {

    }
}