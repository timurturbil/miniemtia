# Realm (roller, client'lar, test kullanıcıları) imajın içinde: ek dosya gerekmez.
FROM quay.io/keycloak/keycloak:26.0
COPY miniemtia-realm.json /opt/keycloak/data/import/miniemtia-realm.json
CMD ["start-dev", "--import-realm"]
