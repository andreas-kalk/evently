FROM bellsoft/liberica-openjdk-alpine:21
WORKDIR /docker
VOLUME ["/docker/media"]
COPY target/backend-0.0.1-SNAPSHOT.jar backend.jar
EXPOSE 8080
ENTRYPOINT ["java","-jar","backend.jar"]