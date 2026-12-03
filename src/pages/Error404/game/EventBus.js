// Tiny event emitter used to pass messages between Phaser scenes and React
// (fragment pickups, damage taken, objective text, game completion, etc.)
class EventBus extends EventTarget {
  emit(eventName, detail) {
    this.dispatchEvent(new CustomEvent(eventName, { detail }));
  }

  on(eventName, callback) {
    const handler = (e) => callback(e.detail);
    this.addEventListener(eventName, handler);
    // return an unsubscribe function
    return () => this.removeEventListener(eventName, handler);
  }

  once(eventName, callback) {
    const handler = (e) => {
      callback(e.detail);
      this.removeEventListener(eventName, handler);
    };
    this.addEventListener(eventName, handler);
  }
}

export default new EventBus();
