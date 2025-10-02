export function secondsToMinutes(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    
    // Pad minutes and seconds to always be 2 digits
    const formattedMins = String(mins).padStart(2, '0');
    const formattedSecs = String(secs).padStart(2, '0');
    
    return `${formattedMins}:${formattedSecs}`;
}