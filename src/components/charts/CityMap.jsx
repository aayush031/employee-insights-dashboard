import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { cityCoordinates } from "../../utils/cityCoordinates";
import "leaflet/dist/leaflet.css";
import L from "leaflet";


delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
    iconRetinaUrl:
        "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png",
    iconUrl:
        "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png",
    shadowUrl:
        "https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png",
});

export default function CityMap({ data }) {

    if (!data) return null;

    return (
        <MapContainer
            center={[22.5, 80]}
            zoom={4}
            style={{ height: "400px", width: "100%" }}
        >

            <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            {data.map((emp, i) => {

                const coords = cityCoordinates[emp.city];

                if (!coords) return null;

                return (
                    <Marker key={i} position={coords}>
                        <Popup>
                            {emp.name} - {emp.city}
                        </Popup>
                    </Marker>
                );

            })}

        </MapContainer>
    );
}