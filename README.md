# @plylang/refs

First-class mutable reference cells (Ref) for local state inside effects and reactive runtimes.

### Types

#### `.Ref ( a. ) *`

A first-class mutable reference cell.

### Words

#### `.new ( a -- ( Ref a ) ) ::`

Creates a new Ref initialized with the given value.

```ply
10 new read  ' => 10
```

#### `.read ( ( Ref a ) -- a ) ::`

Reads the current value stored in the Ref.

#### `.write ( ( Ref a ) a -- ) ::`

Overwrites the value stored in the Ref.

```ply
10 new dup 20 write read  ' => 20
```

#### `.modify ( ( Ref a ) ( a -- a ) -- a ) ::`

Updates the Ref with a quotation and returns the new value.

```ply
10 new dup [ inc ] modify swap read  ' => 11 11
```

#### `.modify_ ( ( Ref a ) ( a -- a ) -- ) ::`

Updates the Ref with a quotation, discarding the new value.

```ply
10 new dup [ 5 add ] modify_ read  ' => 15
```

#### `.modifyWith ( ( Ref a ) ( a -- a b ) -- b ) ::`

Updates the Ref with a quotation that produces the new value (lower) and a return value (upper).

```ply
10 new dup [ dup inc swap ] modifyWith swap read  ' => 10 11
```

