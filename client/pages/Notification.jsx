import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import Navbar from "../componet/Navbar";
import EmptyState from "../components/common/EmptyState";
import Loader from "../components/common/Loader";
import SwapRequestCard from "../components/swap/SwapRequestCard";
import { swapService } from "../services/swapService";

const Notification = () => {
  const [incoming, setIncoming] = useState([]);
  const [outgoing, setOutgoing] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadRequests = async () => {
    setLoading(true);
    try {
      const [incomingRes, outgoingRes] = await Promise.all([
        swapService.incoming(),
        swapService.mine(),
      ]);
      setIncoming(incomingRes.data.requests || []);
      setOutgoing(outgoingRes.data.requests || []);
    } catch (error) {
      toast.error(error.message || "Failed to load requests");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRequests();
  }, []);

  const respond = async (id, status) => {
    try {
      const { data } = await swapService.respond(id, status);
      if (data.success) {
        toast.success(data.message);
        await loadRequests();
      }
    } catch (error) {
      toast.error(error.message || "Failed to respond");
    }
  };

  return (
    <>
      <Navbar />
      <div className="notifivation-conateiner">
        {loading ? <Loader message="Loading requests..." /> : (
          <div className="notification">
            <h2>Incoming Requests</h2>
            {incoming.length ? incoming.map((request) => (
              <SwapRequestCard key={request._id} request={request} onAccept={(id) => respond(id, "Accepted")} onReject={(id) => respond(id, "Rejected")} />
            )) : <EmptyState title="No incoming requests" />}

            <h2>My Requests</h2>
            {outgoing.length ? outgoing.map((request) => (
              <SwapRequestCard key={request._id} request={request} mode="outgoing" />
            )) : <EmptyState title="No sent requests" description="Request a book from the books page." />}
          </div>
        )}
      </div>
    </>
  );
};

export default Notification;
