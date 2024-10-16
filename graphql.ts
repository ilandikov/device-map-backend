export namespace DevicesGQL {
    export interface Location {
        lat: number;
        lon: number;
    }

    export interface CreateDeviceInput {
        deviceType: 'Terminal';
        location: Location;
        userLocation: Location;
    }

    // @ts-ignore
    interface v20241016_1 {}
}
