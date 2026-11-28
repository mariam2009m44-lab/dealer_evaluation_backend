import app as product_app


def test_health():
    response = product_app.app.test_client().get("/health")
    assert response.status_code == 200
    assert response.json["status"] == "ok"


def test_products_endpoint_returns_catalogue():
    response = product_app.app.test_client().get("/products")
    assert response.status_code == 200
    assert "Laptop" in response.json["products"]


def test_dealers_lookup_is_case_insensitive():
    client = product_app.app.test_client()
    response = client.get("/getdealers/laptop")
    assert response.status_code == 200
    assert response.json["dealers"]


def test_unknown_product_returns_not_found():
    response = product_app.app.test_client().get("/getdealers/unknown-item")
    assert response.status_code == 404
    assert "message" in response.json
