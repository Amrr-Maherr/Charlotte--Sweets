"use client";
import { motion } from "framer-motion";

type SalesRepresentativeDetailsViewProps = {
  Data: any;
};

function SalesRepresentativeDetailsView({ Data }: SalesRepresentativeDetailsViewProps) {

  return (
    <section>
      <div className="container Details-container">
        <div className="row Details-row">
          <div className="col-12 Details-col">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="card text-end shadow"
            >
              <div className="card-title text-start">
                <h3>Delivery Representative Details</h3>
              </div>
              {Data.image && (
                <img
                  src={Data.image}
                  className="card-img-top"
                  alt="Delivery Representative"
                  style={{
                    width: "81px",
                    height: "81px",
                    objectFit: "cover",
                    borderRadius: "10px",
                    margin: "0px auto",
                  }}
                />
              )}
              <div className="card-body">
                <div className="table-responsive">
                  <table className="table table-bordered text-start">
                    <tbody>
                      <tr>
                        <th>Name</th>
                        <td>
                          {Data.first_name
                            ? `${Data.first_name} ${Data.last_name}`
                            : "Not Available"}
                        </td>
                      </tr>
                      <tr>
                        <th>Branch</th>
                        <td>{Data.branch ? Data.branch.name : "No Branch"}</td>
                      </tr>
                      <tr>
                        <th>Email</th>
                        <td>{Data.email || "Not Available"}</td>
                      </tr>
                      <tr>
                        <th>Phone Number</th>
                        <td>{Data.phone || "Not Available"}</td>
                      </tr>
                      <tr>
                        <th>Order Status</th>
                        <td>{Data.status || "Not Available"}</td>
                      </tr>
                      <tr>
                        <th>Added Date</th>
                        <td>{Data.verified_at || "Not Available"}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default SalesRepresentativeDetailsView;
