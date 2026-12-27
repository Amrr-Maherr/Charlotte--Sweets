"use client";

import markerShadow from "leaflet/dist/images/marker-shadow.png";

type OrderDetailsViewProps = {
  MapComponent: any;
  displayField: any;
  order: any;
  renderOrderDetails: any;
};

function OrderDetailsView({ MapComponent, displayField, order, renderOrderDetails }: OrderDetailsViewProps) {

  return (
    <div dir="ltr" className="container order-details-container mt-4">
      {renderOrderDetails()}

      {/* Delivery and Map Information */}
      <div className="row">
        <div className="col-md-12 px-2 mb-4">
          <div className="card shadow">
            <div className="card-body d-flex flex-column">
              <h5 className="card-title">Delivery and Map Information</h5>
              <ul className="list-group list-group-flush">
                {displayField("Address Description", order.map_desc)}
                {displayField("Additional Data", order.additional_data)}
                {displayField("Product ID", order.product_id)}
                {displayField("Rejection Cause", order.rejection_cause)}
              </ul>
              <MapComponent
                latitude={order.latitude}
                longitude={order.longitude}
                map_desc={order.map_desc}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default OrderDetailsView;
