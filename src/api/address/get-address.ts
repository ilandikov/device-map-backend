export function getAddress() {
    const addressClient = () => Promise.resolve({ line1: 'line1', line2: 'line2' });
    return addressClient();
}
