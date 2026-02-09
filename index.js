import { setOptions, importLibrary } from '@googlemaps/js-api-loader'
import { TerraDraw, TerraDrawMarkerMode } from 'terra-draw';
import { TerraDrawGoogleMapsAdapter } from 'terra-draw-google-maps-adapter';

setOptions({
    key: 'PUT YOUR GOOGLE MAPS API KEY HERE',
    v: 'weekly',
});

// false - styling works (black marker as expected)
// true - styling does not work (red marker)
const useIntegerIds = true;

const idStrategy = {
    getId: (function () {
        let id = 0;
        return function () {
            return ++id;
        };
    })(),
    isValidId: (id) => {
        return typeof id === "number" && Number.isInteger(id);
    },
};

importLibrary('maps').then(({ Map }) => {
    const map = new Map(document.getElementById('map'), {
        center: { lat: -40, lng: 174 },
        zoom: 7,
    });

    map.addListener('idle', () => {
        const draw = new TerraDraw({
            adapter: new TerraDrawGoogleMapsAdapter({
                lib: google.maps,
                map,
            }),
            idStrategy: useIntegerIds ? idStrategy : undefined,
            modes: [
                new TerraDrawMarkerMode({
                    editable: true,
                    styles: {
                        markerHeight: 41,
                        markerUrl: '/img/marker-icon-black.png',
                        markerWidth: 25,
                    },
                }),
            ],
        });

        draw.start();

        draw.on('ready', () => {
            draw.addFeatures([{
                geometry: {
                    coordinates: [174, -40],
                    type: 'Point',
                },
                id: useIntegerIds ? idStrategy.getId() : '36b8f84d-df4e-4d49-b662-bcde71a8764f',
                properties: {
                    marker: true,
                    mode: 'marker',
                },
                type: 'Feature',
            }]);
        });
    });
});
