module.exports = {
    ...require('@yandex/ymaps3-cli/jest.config'),
    // Projection tests use Turf and do not load the Maps API.
    setupFiles: []
};
