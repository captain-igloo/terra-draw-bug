If I use integers for my feature ids, I cannot style the features.  I am using the google maps adapter.

```
git clone git@github.com:captain-igloo/terra-draw-bug.git
cd terra-draw-bug
```

Add your google maps key in index.js.

```
npm ci
npm run build
```

A red marker is shown on the map instead of the expected black marker.  If you set `useIntegerIds` false in index.js, a black marker is shown.

See https://github.com/JamesLMilner/terra-draw/issues/809
