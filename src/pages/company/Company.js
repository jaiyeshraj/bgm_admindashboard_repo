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

//ROUTES
import { ADD_COMPANY } from '../../routes/routes';

const Company = () => {
  const intl = useIntl();
  const history = useHistory();
  const dispatch = useDispatch();
  const [page, setPage] = useState(1);
  const limit = 10;

  const getCompanyList = useSelector(state => state.auth.getCompanyList);
  console.log('getCompanyList', getCompanyList);
  const names = ['Company Name', 'Company Logo', 'Company Code', 'Color Code', 'Actions'];

  // const [searchName, setSearchName] = useState('');
  // const [searchField, setSearchField] = useState('');
  // const [searchShow, setSearchShow] = useState(false);

  const [searchInput, setSearchInput] = useState('');

  const searchItems = searchValue => {
    setSearchInput(searchValue);
  };

  const [show, setShow] = useState(false);

  const handleCancel = () => setShow(false);
  const [companyId, setCompanyId] = useState('');
  console.log(companyId, 'companytId');

  const changePage = (_selected, value) => {
    setPage(value);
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

  // useEffect(() => {
  //   dispatch(AuthActions.listCompanyRequest({ skip: page, limit: limit }));
  // }, []);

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
      <input
        type="text"
        // value=""
        // name="keyword"
        placeholder="Search"
        style={{ marginTop: '48px', padding: '6px', border: '1px solid black', borderRadius: '6px', width: '20%' }}
        onChange={e => {
          console.log(e.target.value, 'googg');
          searchItems(e.target.value);
        }}
      />
      <S.buttonContainer>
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
          {getCompanyList?.map(x => (
            <S.tr>
              <S.td>{x.name}</S.td>
              <img style={{ width: '100px', padding: '20px' }} src={getImageUrl(x?.logo)} alt="companylogo-img" />
              <S.td>{x.companyCode}</S.td>
              <S.td>{x.colorCode}</S.td>

              <S.td>
                <S.ActionDiv>
                  <AiOutlineEdit style={{ marginRight: '16px' }} size={18} color={'#2196f3'} onClick={() => editCompany(x)} />
                  <AiOutlineDelete
                    size={18}
                    color={'#ff1931'}
                    onClick={() => {
                      deleteItem(x._id);
                    }}
                  />
                </S.ActionDiv>
              </S.td>
            </S.tr>
          ))}
        </tbody>
      </S.table>
      <S.Pagination>
        <Pagination count={3} page={page} onChange={changePage} variant="outlined" shape="rounded" />
      </S.Pagination>
    </Layout>
  );
};

export default Company;
