import React, { useEffect, useState } from 'react';
import { useIntl } from 'react-intl';
import * as S from './company.styles';
import { useDispatch, useSelector } from 'react-redux';
import { useHistory } from 'react-router-dom';
import CustomModal from 'components/modal/Modal';
import Pagination from '@material-ui/lab/Pagination';
import { getImageUrl } from '../../configs/utils';

//component
import Layout from 'components/layout/Layout';
import * as AuthActions from 'redux/auth/auth.actions';
import { AiOutlineEdit, AiOutlineDelete } from 'react-icons/ai';
import { MdVerified, MdCancel } from 'react-icons/md';

//ROUTES
import { ADD_COMPANY } from '../../routes/routes';

const Company = () => {
  const intl = useIntl();
  const history = useHistory();
  const dispatch = useDispatch();
  const [page, setPage] = useState(1);
  const limit = 10;

  const totalCompanyCount = useSelector(state => state.auth.getCompanyList);
  const totalPages_pre = totalCompanyCount?.totalCount / limit;
  const totalPages = totalCompanyCount?.totalCount % limit === 0 ? totalPages_pre : Math.trunc(totalPages_pre) + 1;

  const getCompanyList = useSelector(state => state.auth.getCompanyList);
  console.log('getCompanyList', getCompanyList);
  const names = ['Company Name', 'Company Logo', 'Company Code', 'Color Code', 'Status', 'Actions'];

  const handleChange = e => {
    console.log(typeof e.target.value, 'eeee');
    if (typeof e.target.value === 'string') {
      dispatch(AuthActions.listCompanyRequest({ skip: page, limit: limit, keyword: e.target.value }));
      setPage(1);
    }
  };

  const [show, setShow] = useState(false);

  const handleCancel = () => setShow(false);
  const [companyId, setCompanyId] = useState('');

  const changePage = (_selected, value) => {
    console.log('changePage', value);
    setPage(Number(value));
  };

  const deleteItem = val => {
    setCompanyId(val);
    setShow(true);
  };

  const handleDelete = () => {
    const functionStateUpdate = () => {
      dispatch(AuthActions.listCompanyRequest());
    };

    dispatch(
      AuthActions.deleteCompanyRequest({
        data: {
          id: companyId,
        },
        functionStateUpdate,
      })
    );
    setShow(false);
  };

  const editCompany = editData => {
    history.push({ pathname: ADD_COMPANY, state: editData });
  };

  useEffect(() => {
    dispatch(AuthActions.listCompanyRequest({ skip: page, limit: limit, keyword: '' }));
  }, [page]);

  return (
    <Layout heading={intl.formatMessage({ id: 'company' })}>
      <CustomModal
        confirmBtn
        show={show}
        handleOk={handleDelete}
        handleCancel={handleCancel}
        heading={intl.formatMessage({ id: 'delete_warning' })}
      />

      <S.buttonContainer>
        <input
          type="text"
          placeholder="Search"
          style={{ marginTop: '14px', padding: '8px', borderRadius: '6px', border: '1px solid black', width: '20%' }}
          onChange={e => handleChange(e)}
        />
        <S.button onClick={() => history.push(ADD_COMPANY)}>Add Company Details</S.button>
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
          {getCompanyList?.data?.map(company => (
            <S.tr>
              <S.td>{company?.name}</S.td>
              <S.td>
                <img style={{ width: '100px', padding: '20px' }} src={getImageUrl(company?.logo)} alt="companylogo-img" />
              </S.td>
              <S.td>{company?.companyCode}</S.td>
              <S.td>{company?.colorCode}</S.td>
              <S.td>
                {company?.status ? (
                  <>
                    <MdVerified style={{ color: 'green' }} />
                  </>
                ) : (
                  <>
                    <MdCancel style={{ color: 'red' }} />
                  </>
                )}
              </S.td>
              <S.td>
                <S.ActionDiv>
                  <AiOutlineEdit style={{ marginRight: '16px' }} size={18} color={'#2196f3'} onClick={() => editCompany(company)} />
                  <AiOutlineDelete
                    size={18}
                    color={'#ff1931'}
                    onClick={() => {
                      deleteItem(company?._id);
                    }}
                  />
                </S.ActionDiv>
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

export default Company;
