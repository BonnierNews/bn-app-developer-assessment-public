FROM node:24-alpine as builder

WORKDIR /opt/app

# First add just the package json file and do in-container install
# This way, we only rebuild deps if package.json is changed
COPY package*.json ./

RUN npm ci --omit=dev

FROM node:24-alpine as runtime
WORKDIR /opt/app

COPY app.js ./
COPY lib/ ./lib
COPY config/ ./config
COPY --from=builder /opt/app/package*.json /opt/app/
COPY --from=builder /opt/app/node_modules/ /opt/app/node_modules/

EXPOSE 3000
ENTRYPOINT [ "node" ]
CMD [ "app.js" ]
