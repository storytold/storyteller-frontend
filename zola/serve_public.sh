#!/bin/bash

pushd public
echo "Running Python HTTP Server"
python3 -m http.server 9000
echo "Closing Python HTTP Server"
popd
