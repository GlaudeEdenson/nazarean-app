"use client";
import { useMemo, useState } from "react";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  DeleteIcon,
  EditIcon,
} from "@/src/Lib/icons";
import Confirm from "../Modal/Confirm";

type BaseRecord = Record<string, unknown>;

interface TableProps<T> {
  headeContent: string[];
  row: T[];
  renderRow: (item: T) => React.ReactNode[];
  actions?: boolean;
  pageToDisplay?: number;
  editData?: (item: T) => void;
  deleteData?: (item: T) => void;
  loading?: boolean;
}

function Table<T extends BaseRecord>({
  headeContent,
  row,
  renderRow,
  actions,
  pageToDisplay,
  editData,
  deleteData,
  loading,
}: TableProps<T>) {
  const ITEMS_PER_PAGE = pageToDisplay || 20;

  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(row.length / ITEMS_PER_PAGE);

  const paginatedRows = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return row.slice(start, start + ITEMS_PER_PAGE);
  }, [row, currentPage]);

  const handlePrev = () => setCurrentPage((p) => Math.max(1, p - 1));
  const handleNex = () => {
    if (currentPage < totalPages) {
      setCurrentPage((p) => p + 1);
    }
  };
  const handleSelectPage = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setCurrentPage(Number(e.target.value));
  };

  return (
    <div className="flex flex-col items-end w-full">
      <div className="overflow-x-auto rounded-box border border-base-content/10 bg-accent/10 backdrop-blur-[15px] w-full">
        <table className="table">
          <thead className="bg-base-200/40 backdrop-blur-[15px]">
            <tr>
              {headeContent.map((t, i) => (
                <th key={i}>{t}</th>
              ))}
              {actions && (
                <>
                  <th>Modifier</th>
                  <th>supprimer</th>
                </>
              )}
            </tr>
          </thead>
          <tbody>
            {!loading ? (
              paginatedRows.length > 0 ? (
                paginatedRows.map((item, i) => (
                  <tr
                    key={i}
                    className="hover:bg-base-200 ease-in duration-300"
                  >
                    {renderRow(item).map((val, index) => (
                      <td key={index}>{val}</td>
                    ))}

                    {actions && (
                      <>
                        <td>
                          <button
                            className="btn btn-circle p-2 btn-accent text-black"
                            onClick={() => editData?.(item)}
                          >
                            <EditIcon style="size-4.5!" />
                          </button>
                        </td>
                        <td>
                          <Confirm
                            tile={
                              "Vous allez supprimer définitivement ces données"
                            }
                            message={
                              "Êtes-vous sûr de vouloir supprimer ces données ?"
                            }
                            confirmText={"Supprimer"}
                            cancelText={"Annuler"}
                            onConfirm={() => deleteData?.(item)}
                            onCancel={() => {}}
                          >
                            <button className="btn btn-circle p-2 btn-error text-black">
                              <DeleteIcon style="size-4.5!" />
                            </button>
                          </Confirm>
                        </td>
                      </>
                    )}
                  </tr>
                ))
              ) : (
                <tr>
                  <td>Aucune donnée trouvée</td>
                </tr>
              )
            ) : (
              <tr>
                <td>
                  <span className="loading loading-spinner loading-xl"></span>
                </td>
              </tr>
            )}
          </tbody>
          <tfoot>
            <tr>
              {Array.from(
                { length: headeContent.length + (actions ? 2 : 0) - 1 },
                (_, i) => (
                  <td key={i}></td>
                ),
              )}
              <td>
                <div className="join">
                  <button
                    className="join-item btn bg-base-200/40 backdrop-blur-[15px] border-none"
                    onClick={handlePrev}
                  >
                    <ArrowLeftIcon style="size-4.5!" />
                  </button>
                  <select
                    value={currentPage}
                    className="select select-bordered join-item focus:outline-none! focus:border-none! w-20! bg-base-200/40 backdrop-blur-[15px]"
                    onChange={handleSelectPage}
                    id="page-select"
                  >
                    {Array.from({ length: totalPages }, (_, i) => (
                      <option key={i + 1} value={i + 1}>
                        Page {i + 1}
                      </option>
                    ))}
                  </select>
                  <button
                    className="join-item btn bg-base-200/40 backdrop-blur-[15px] border-none"
                    onClick={handleNex}
                  >
                    <ArrowRightIcon style="size-4.5!" />
                  </button>
                </div>
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}

export default Table;
