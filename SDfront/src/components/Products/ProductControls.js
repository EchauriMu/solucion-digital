import React from 'react';
import { Card, CardBody, Label, Button, Select } from '@windmill/react-ui';
import { ListViewIcon, GridViewIcon } from '../../icons';

const ProductControls = ({
  page,
  dataLength,
  totalResults,
  resultsPerPage,
  setResultsPerPage,
  view,
  handleChangeView,
}) => {
  const start = (page - 1) * resultsPerPage + 1;
  const end = (page - 1) * resultsPerPage + dataLength;

  return (
    <Card className="mt-5 mb-5 shadow-md">
      <CardBody>
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {totalResults > 0
                ? `Mostrando ${start}-${end} de ${totalResults} productos`
                : 'Mostrando 0 de 0 productos'}
            </p>

            <Label className="mr-8 ml-auto">
              <Select
                className="py-3"
                value={resultsPerPage}
                onChange={(e) => setResultsPerPage(parseInt(e.target.value, 10))}
              >
                <option value="10">10 por página</option>
                <option value="20">20 por página</option>
                <option value="50">50 por página</option>
                <option value="100">100 por página</option>
              </Select>
            </Label>
          </div>
          <div className="">
            <Button
              icon={view === 'list' ? ListViewIcon : GridViewIcon}
              className="p-2"
              aria-label="Change View"
              onClick={handleChangeView}
            />
          </div>
        </div>
      </CardBody>
    </Card>
  );
};

export default ProductControls;
