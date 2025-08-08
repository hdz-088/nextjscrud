import { DataGrid } from "@mui/x-data-grid";
import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import EditIcon from "@mui/icons-material/Edit";
import DeleteTwoToneIcon from "@mui/icons-material/DeleteTwoTone";
import { getUsers, deleteUser } from "@/services/api";

export default function UserTable() {
  const [users, setUsers] = useState([]);
  const router = useRouter();

  useEffect(() => {
    getUsers().then(setUsers).catch(console.error);
  }, []);

  const handleDelete = async (id) => {
    await deleteUser(id);
    setUsers((prev) => prev.filter((user) => user.id !== id));
  };

  const columns = [
    { field: "id", headerName: "ID", width: 70 },
    { field: "name", headerName: "Name", width: 150 },
    { field: "email", headerName: "Email", width: 200 },
    { field: "phone", headerName: "Phone", width: 150 },
    { field: "age", headerName: "Age", width: 80 },
    // { field: "address", headerName: "Address", width: 200 },
    { field: "role", headerName: "Role", width: 120 },
    { field: "status", headerName: "Status", width: 120 },
    {
      field: "actions",
      headerName: "Actions",
      width: 150,
      renderCell: (params) => (
        <div className="flex gap-2">
          <button
            onClick={() => router.push(`/form/${params.row.id}`)}
            className="px-3 rounded-full shadow-md hover:bg-blue-500  cursor-pointer transition-all duration-300"
          >
            <EditIcon />
          </button>
          <button
            onClick={() => handleDelete(params.row.id)}
            className="px-3 rounded-full shadow-md hover:bg-red-500  cursor-pointer transition-all duration-300"
          >
            <DeleteTwoToneIcon />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="p-6 rounded-lg shadow-lg">
      <div
        style={{ height: 550 }}
        className="rounded-lg shadow-lg overflow-hidden w-[90vw] lg:w-full"
      >
        <DataGrid
          columns={columns}
          rows={users}
          rowsPerPageOptions={[5, 10, 20]}
          onPageSizeChange={(newPageSize) => setPageSize(newPageSize)}
          onCellEditCommit={(params) => setRowId(params.id)}
          sx={{
            border: "none",
            width: "fit-content",
            borderRadius: 2,
            bgcolor: "#1a1a1a",
            color: "#f1f1f1",
            fontFamily: "Poppins",
            "& .MuiDataGrid-columnHeaders": {
              backgroundColor: "#1a1a1a",
              color: "#000000",
              fontWeight: 900,
              fontSize: "18px",
              textAlign: "center",
              // borderBottom: "1px solid rgba(34, 35, 35, 0.3)",
            },
            "& .MuiDataGrid-row:hover": {
              backgroundColor: "#0f0f0f",
              transition: "background-color 0.3s ease",
              cursor: "pointer",
            },

            "& .MuiDataGrid-footerContainer": {
              backgroundColor: "#0f0f0f",
              color: "#ffffff",
              borderTop: "1px solid rgba(34, 35, 35, 0.3)",
            },

            "& .MuiDataGrid-selectedRowCount": {
              color: "#c9c9c9",
            },
            "& .MuiDataGrid-pagination": {
              color: "f1f1f1",
            },
            "& .MuiDataGrid-columnSeparator": {
              color: "#858585",
            },
            "& .MuiDataGrid-footerContainer": {
              backgroundColor: "#1f1f1f",
              color: "#f1f1f1",
            },

            "& .MuiTablePagination-root": {
              color: "#f1f1f1",
            },

            "& .MuiTablePagination-selectLabel": {
              color: "#c0c0c0",
              backgroundColor: "#1f1f1f",
            },

            "& .MuiSelect-select": {
              color: "#ffffff",
              backgroundColor: "#2a2a2a",
            },

            "& .MuiSvgIcon-root": {
              color: "#f1f1f1",
            },

            "& .Mui-disabled .MuiSvgIcon-root": {
              color: "#555555",
            },

            "& .MuiMenu-paper": {
              backgroundColor: "#1f1f1f",
              color: "#ffffff",
            },
            "& .MuiDataGrid-row.Mui-selected": {
              backgroundColor: "#2a2e36 !important",
              color: "#ffffff",
            },

            "& .MuiDataGrid-row.Mui-selected:hover": {
              backgroundColor: "#373d47 !important",
            },

            "& .MuiDataGrid-cell:focus": {
              outline: "none",
            },
          }}
        />
      </div>
    </div>
  );
}
