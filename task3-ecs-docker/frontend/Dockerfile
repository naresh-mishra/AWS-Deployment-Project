FROM node:16-alpine

ENV BACKEND_URL=http://backend:5000

WORKDIR /app

ADD . /app

RUN npm install

ENTRYPOINT ["npm"]

CMD ["start"]