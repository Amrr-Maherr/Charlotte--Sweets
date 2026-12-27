"use client";

import Loader from "@/components/Loader";
import Acc from "@/assets/Group 12.png";
import Dec from "@/assets/Group 13.png";

type AllRequestsViewProps = {
  handleAccept: any;
  handleReject: any;
  loading: any;
  requests: any;
};

function AllRequestsView({ handleAccept, handleReject, loading, requests }: AllRequestsViewProps) {

  return (
    <>
      {loading ? (
        <>
          <Loader />
        </>
      ) : (
        <>
          <div className="container">
            <h2
              className="text-start py-4"
              style={{ fontSize: "20px", fontWeight: "bold" }}
            >
              All Pending Requests
            </h2>
            {requests.length === 0 ? (
              <p className="text-start">No pending requests.</p>
            ) : (
              <div className="table-responsive">
                <table className="table table-hover text-center AllRequests-table">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Type</th>
                      <th>Image</th>
                      <th>Branch</th>
                      <th style={{ width: "130px" }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {requests.map((request) => (
                      <tr key={request.id}>
                        <td>
                          {request.first_name} {request.last_name}
                        </td>
                        <td>{request.type}</td> {/* Type */}
                        <td>
                          <img
                            src={request.image || ""}
                            alt={`${request.first_name} ${request.last_name}`}
                            style={{
                              width: "50px",
                              height: "50px",
                              borderRadius: "50%",
                            }}
                          />
                        </td>
                        <td>
                          {request.branch ? request.branch.name : "No branch"}
                        </td>
                        <td>
                          <div
                            style={{
                              display: "flex",
                              justifyContent: "center",
                            }}
                          >
                            <img
                              style={{ cursor: "pointer", margin: "0 5px" }}
                              src={Acc.src}
                              alt="Accept"
                              onClick={() =>
                                handleReject(request.id, request.type)
                              }
                            />
                            <img
                              style={{ cursor: "pointer", margin: "0 5px" }}
                              src={Dec.src}
                              alt="Reject"
                              onClick={() =>
                                handleAccept(request.id, request.type)
                              }
                            />
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </>
      )}
    </>
  );
}

export default AllRequestsView;
