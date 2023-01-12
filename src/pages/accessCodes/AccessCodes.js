import React, { useEffect, useState, useRef } from 'react';
import { useIntl } from 'react-intl';
import * as S from './accessCodes.styles';
import { useDispatch, useSelector } from 'react-redux';
import { useHistory } from 'react-router-dom';
import Pagination from '@material-ui/lab/Pagination';
import { CSVLink } from 'react-csv';
import { saveAs } from 'file-saver';

//component
import Layout from 'components/layout/Layout';
import * as AuthActions from 'redux/auth/auth.actions';
import { AiOutlineEdit } from 'react-icons/ai';
import { FiDownload } from 'react-icons/fi';

//ROUTES
import { ADD_ACCESS_CODE } from '../../routes/routes';

const AccessCodes = () => {
  const intl = useIntl();
  const history = useHistory();
  const dispatch = useDispatch();
  const [page, setPage] = useState(1);
  const limit = 10;

  const csvLink = useRef();

  const totalAccessCount = useSelector(state => state?.auth?.listAccess);
  const totalPages_pre = totalAccessCount?.totalCount / limit;
  const totalPages = totalAccessCount?.totalCount % limit === 0 ? totalPages_pre : Math.trunc(totalPages_pre) + 1;

  const listAccess = useSelector(state => state?.auth?.listAccess);
  console.log('listAccess', listAccess);
  const names = ['Company Name', 'Department Name', 'Access Codes First', 'Access Codes Last', 'Access Code Count', 'Actions', 'Download Codes'];

  const changePage = (_selected, value) => {
    console.log('changePage', value);
    setPage(Number(value));
  };

  const exportAccessCodes = useSelector(state => state.auth.exportAccessCodes);
  console.log(exportAccessCodes, 'exportAccessCodes');

  const handleChange = e => {
    console.log(e.target.value, 'eeee');
    dispatch(AuthActions.listAccessRequest({ skip: page, limit: limit, keyword: e.target.value }));
    setPage(1);
  };

  const editAccess = editData => {
    history.push({ pathname: ADD_ACCESS_CODE, state: editData });
  };

  useEffect(() => {
    dispatch(AuthActions.listAccessRequest({ skip: page, limit: limit, keyword: '' }));
  }, [page]);

  useEffect(() => {
    if (exportAccessCodes?.path) {
      saveAs(exportAccessCodes?.path);
    }
  }, [exportAccessCodes?.path]);

  const handleAction = (actionType, id) => {
    if (actionType === 'DOWNLOAD') {
      dispatch(
        AuthActions.exportCodesRequest({
          data: {
            id: id,
          },
        })
      );
    }
  };

  useEffect(() => {
    setTimeout(() => {
      dispatch(AuthActions.deleteCodesRequest());
    }, 500);
  }, [exportAccessCodes?.path]);

  return (
    <Layout heading={intl.formatMessage({ id: 'accesscodes' })}>
      <S.buttonContainer>
        <input
          type="text"
          placeholder="Search"
          style={{ marginTop: '35px', padding: '8px', borderRadius: '6px', border: '1px solid black', width: '20%' }}
          onChange={e => handleChange(e)}
        />
        <S.button onClick={() => history.push(ADD_ACCESS_CODE)}>Add Access Code</S.button>
      </S.buttonContainer>
      <S.table className="table">
        <thead className="table-th">
          <S.tr>
            {names.map(x => (
              <S.th>{x}</S.th>
            ))}
          </S.tr>
        </thead>

        <tbody className="table-body">
          {listAccess?.data?.map(access => (
            <S.tr>
              <S.td>{access?.companyName}</S.td>
              <S.td>{access?.departmentName}</S.td>
              <S.td>{access?.accessCodesfirst}</S.td>
              <S.td>{access?.accessCodeslast}</S.td>
              <S.td>{access?.accessCodeCount}</S.td>

              <S.td>
                <S.ActionDiv>
                  <AiOutlineEdit style={{ marginRight: '16px' }} size={18} color={'#2196f3'} onClick={() => editAccess(access)} />
                </S.ActionDiv>
              </S.td>

              <S.td>
                <div>
                  <FiDownload onClick={() => handleAction('DOWNLOAD', access?._id)} />

                  {exportAccessCodes?.path ? <CSVLink data={exportAccessCodes?.path} className="hidden" ref={csvLink} /> : ''}
                </div>
              </S.td>
            </S.tr>
          ))}
        </tbody>
      </S.table>
      <S.Pagination>
        <Pagination count={totalPages ? totalPages : 0} page={page} onChange={changePage} variant="outlined" shape="rounded" />
      </S.Pagination>
    </Layout>
  );
};

export default AccessCodes;
