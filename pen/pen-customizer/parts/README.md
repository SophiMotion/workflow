# Detachable pen parts

All STL coordinates use millimetres in the same assembly frame as the body.

- `pen-nose.stl`: tessellated from the bundled `pen cap .step`, using OpenCascade via occt-import-js (0.025 mm linear deflection, 0.15 rad angular deflection). Original X coordinates 111–140 mm retained; Y/Z translated +6.5654 mm to align with the template thread axis. The original internal thread geometry is retained.
- `metal-tip-reference.stl`: closed rotational reference for the exposed refill tip, X=139–144 mm, maximum radius 1.18 mm. This is a visualization/reference part, not a working refill or writing mechanism.

The body export remains the original engraved-body STL. Download each part separately. Full assembly is 144 mm long; exploded offsets are visual only and do not affect exported files. Print tolerances and refill compatibility require physical verification.
