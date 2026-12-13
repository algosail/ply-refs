export function new_ref(value) {
  return { value }
}

export function read_ref(ref) {
  return ref.value
}

export function write_ref(ref, value) {
  ref.value = value
}
