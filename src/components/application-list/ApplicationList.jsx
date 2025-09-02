import ApplicationTable from './ApplicationTable';
import FilterSidebar from '../filter-sidebar/FilterSidebar';
import TableActions from '../table-actions/TableActions';

const ApplicationList = ({
    applications,
    onApplyFilters,
}) => {
    return (
        <div className="applied-list-wrap">
            <div className="row g-lg-4 gy-5">
                <div className="col-xl-12 col-lg-12">
                    <div className="table-wrapper2">
                        <TableActions />
                        <ApplicationTable applications={applications} />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ApplicationList;