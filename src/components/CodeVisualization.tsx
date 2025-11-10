import { useCallback } from "react";
import {
  ReactFlow,
  MiniMap,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  addEdge,
  BackgroundVariant,
  type Connection,
  type Edge,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";

interface CodeVisualizationProps {
  repositoryId: string;
}

const initialNodes = [
  {
    id: "1",
    type: "default",
    data: { label: "UserService" },
    position: { x: 250, y: 5 },
    style: { 
      background: "hsl(189, 94%, 43%)", 
      color: "hsl(222, 47%, 11%)",
      border: "2px solid hsl(189, 94%, 43%)",
      borderRadius: "0.75rem",
      padding: "12px 20px",
      fontWeight: "600",
    },
  },
  {
    id: "2",
    data: { label: "AuthController" },
    position: { x: 100, y: 100 },
    style: { 
      background: "hsl(222, 47%, 14%)", 
      color: "hsl(210, 40%, 98%)",
      border: "2px solid hsl(217, 33%, 22%)",
      borderRadius: "0.75rem",
      padding: "12px 20px",
    },
  },
  {
    id: "3",
    data: { label: "DatabaseService" },
    position: { x: 400, y: 100 },
    style: { 
      background: "hsl(222, 47%, 14%)", 
      color: "hsl(210, 40%, 98%)",
      border: "2px solid hsl(217, 33%, 22%)",
      borderRadius: "0.75rem",
      padding: "12px 20px",
    },
  },
  {
    id: "4",
    data: { label: "ValidationMiddleware" },
    position: { x: 250, y: 200 },
    style: { 
      background: "hsl(217, 91%, 60%)", 
      color: "hsl(222, 47%, 11%)",
      border: "2px solid hsl(217, 91%, 60%)",
      borderRadius: "0.75rem",
      padding: "12px 20px",
      fontWeight: "600",
    },
  },
];

const initialEdges = [
  { 
    id: "e1-2", 
    source: "1", 
    target: "2",
    animated: true,
    style: { stroke: "hsl(189, 94%, 43%)", strokeWidth: 2 },
  },
  { 
    id: "e1-3", 
    source: "1", 
    target: "3",
    animated: true,
    style: { stroke: "hsl(189, 94%, 43%)", strokeWidth: 2 },
  },
  { 
    id: "e2-4", 
    source: "2", 
    target: "4",
    style: { stroke: "hsl(217, 33%, 22%)", strokeWidth: 2 },
  },
];

export const CodeVisualization = ({ repositoryId }: CodeVisualizationProps) => {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  return (
    <div style={{ width: "100%", height: "500px" }} className="rounded-lg overflow-hidden border border-border">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        fitView
        style={{ background: "hsl(222, 47%, 11%)" }}
      >
        <Controls className="bg-card border-border" />
        <MiniMap 
          className="bg-card border-border"
          nodeColor={(node) => {
            return node.style?.background?.toString() || "hsl(222, 47%, 14%)";
          }}
        />
        <Background variant={BackgroundVariant.Dots} gap={12} size={1} color="hsl(217, 33%, 22%)" />
      </ReactFlow>
    </div>
  );
};
