FROM gradle:8.14.3-jdk21 AS build
WORKDIR /app
COPY --chown=gradle:gradle . .
# Fails the deployment if tests or compilation fail
RUN gradle --no-daemon :shared:jvmTest :server:installDist

FROM eclipse-temurin:21-jre
COPY --from=build /app/server/build/install/server /opt/app
USER 1000
EXPOSE 8080
CMD ["/opt/app/bin/server"]
